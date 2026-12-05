// Copyright (c) 2026 Pigsty
// SPDX-License-Identifier: AGPL-3.0-or-later

package api

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/pem"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"slices"
	"testing"
	"time"

	"github.com/go-openapi/runtime/flagext"
	flags "github.com/jessevdk/go-flags"
	"github.com/minio/console/api/operations"
)

func TestOutboundTLSKeyExchangeDefaults(t *testing.T) {
	preserveOutboundTLSState(t)
	for _, debug := range []string{"tlsmlkem=0", "tlsmlkem=1"} {
		t.Run(debug, func(t *testing.T) {
			t.Setenv("GODEBUG", debug)
			hellos := make(chan []tls.CurveID, 1)
			server := httptest.NewUnstartedServer(okHandler())
			server.TLS = &tls.Config{GetConfigForClient: func(hello *tls.ClientHelloInfo) (*tls.Config, error) {
				select {
				case hellos <- slices.Clone(hello.SupportedCurves):
				default:
				}
				return nil, nil
			}}
			server.StartTLS()
			defer server.Close()
			GlobalRootCAs = poolWithServerCertificate(t, server)
			ApplyGlobalRootCAs()
			t.Setenv(ConsoleMinIOServer, server.URL)
			t.Setenv(ConsoleMinIOServerTLSSkipVerify, "off")
			for name, client := range map[string]*http.Client{
				"identity-provider": GetConsoleHTTPClient(""),
				"SILO-and-STS":      GetMinIOHTTPClient(""),
			} {
				t.Run(name, func(t *testing.T) {
					GlobalTransport.CloseIdleConnections()
					status, err := fetch(t, client, server.URL)
					if err != nil || status != http.StatusOK {
						t.Fatalf("status %d, error %v", status, err)
					}
					curves := <-hellos
					if got, want := slices.Contains(curves, tls.X25519MLKEM768), debug == "tlsmlkem=1"; got != want {
						t.Errorf("ML-KEM offered = %v, want %v; curves %v", got, want, curves)
					}
				})
			}
		})
	}
}

func TestInboundServerTLSKeyExchangeDefaults(t *testing.T) {
	for _, debug := range []string{"tlsmlkem=0", "tlsmlkem=1"} {
		t.Run(debug, func(t *testing.T) {
			t.Setenv("GODEBUG", debug)
			consoleAPI := &operations.ConsoleAPI{PreServerShutdown: func() {}, ServerShutdown: func() {}, Logger: t.Logf}
			server := NewServer(consoleAPI)
			seed := httptest.NewTLSServer(http.NotFoundHandler())
			cert := seed.TLS.Certificates[0]
			previousManager := GlobalTLSCertsManager
			GlobalTLSCertsManager = keepAliveTestCertManager{cert: &cert}
			t.Cleanup(func() { GlobalTLSCertsManager = previousManager })
			seed.Close()

			certPath, keyPath := filepath.Join(t.TempDir(), "server.pem"), filepath.Join(t.TempDir(), "server.key")
			key, err := x509.MarshalPKCS8PrivateKey(cert.PrivateKey)
			if err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(certPath, pem.EncodeToMemory(&pem.Block{Type: "CERTIFICATE", Bytes: cert.Certificate[0]}), 0o600); err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(keyPath, pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: key}), 0o600); err != nil {
				t.Fatal(err)
			}

			roots := x509.NewCertPool()
			roots.AddCert(seed.Certificate())
			server.EnabledListeners = []string{"https"}
			server.TLSHost, server.TLSPort = "127.0.0.1", 0
			server.TLSCertificate, server.TLSCertificateKey = flags.Filename(certPath), flags.Filename(keyPath)
			server.MaxHeaderSize = flagext.ByteSize(1 << 20)
			server.GracefulTimeout = time.Second
			server.SetHandler(okHandler())

			listeners, err := server.TLSListener()
			if err != nil {
				t.Fatal(err)
			}
			done := make(chan error, 1)
			go func() { done <- server.Serve() }()
			t.Cleanup(func() {
				_ = server.Shutdown()
				select {
				case <-done:
				case <-time.After(3 * time.Second):
				}
			})

			addr := listeners[0].Addr().String()
			for _, curve := range []tls.CurveID{tls.X25519MLKEM768, tls.CurveP256} {
				conn, err := tls.Dial("tcp", addr, &tls.Config{
					RootCAs:          roots,
					MinVersion:       tls.VersionTLS13,
					CurvePreferences: []tls.CurveID{curve},
				})
				wantSuccess := curve == tls.CurveP256 || debug == "tlsmlkem=1"
				if (err == nil) != wantSuccess {
					t.Errorf("curve %v: error %v, want success %v", curve, err, wantSuccess)
				}
				if conn != nil {
					_ = conn.Close()
				}
			}
		})
	}
}
