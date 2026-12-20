PWD := $(shell pwd)
GOPATH := $(shell go env GOPATH)
# Sets the build version based on the output of the following command, if we are building for a tag, that's the build else it uses the current git branch as the build
BUILD_VERSION:=$(shell git describe --exact-match --tags $(git log -n1 --pretty='%h') 2>/dev/null || git rev-parse --abbrev-ref HEAD 2>/dev/null)
BUILD_TIME:=$(shell TZ=UTC git show -s --format=%cd --date=format-local:%Y-%m-%dT%H:%M:%SZ HEAD)
BUILD_COMMIT:=$(shell git rev-parse HEAD)
BUILD_EPOCH:=$(shell git show -s --format=%ct HEAD)
IMAGE_VERSION := $(subst /,-,$(BUILD_VERSION))
TAG ?= "docker.io/pgsty/silo-console:$(IMAGE_VERSION)-dev"
# Retain the historical variable name for test-script compatibility. Release
# gates run against a pinned SILO image; override it explicitly for an advisory
# upstream compatibility probe.
MINIO_VERSION ?= "docker.io/pgsty/silo:RELEASE.2026-09-03T13-18-01Z"

TARGET_BUCKET ?= "target"
NODE_VERSION := $(shell cat .nvmrc)
GOLANGCI_VERSION := 2.16.0

default: console

.PHONY: console getdeps verifiers credits replacements deps-release fmt lint
console:
	@echo "Building SILO Console binary to './console'"
	@(GO111MODULE=on CGO_ENABLED=0 go build -trimpath --tags=kqueue --ldflags "-s -w" -o console ./cmd/console)

getdeps:
	@mkdir -p ${GOPATH}/bin
	@if ! ${GOPATH}/bin/golangci-lint --version 2>/dev/null | grep -qF " $(GOLANGCI_VERSION) "; then \
		echo "Installing golangci-lint v$(GOLANGCI_VERSION)"; \
		go install github.com/golangci/golangci-lint/v2/cmd/golangci-lint@v$(GOLANGCI_VERSION); \
	fi

verifiers: getdeps fmt lint replacements deps-release credits

credits:
	@echo "Running $@ check"
	@go run ./hack/credits check --go
replacements:
	@echo "Running $@ check"
	@go run ./hack/replacements check

deps-release:
	@echo "Running $@ check"
	@hack/deps-release-check.sh structural
	@bash hack/check-mc-source_test.sh

fmt:
	@echo "Running $@ check"
	@(env bash $(PWD)/verify-gofmt.sh)

crosscompile:
	@(env bash $(PWD)/cross-compile.sh $(arg1))

lint:
	@echo "Running $@ check"
	@GO111MODULE=on ${GOPATH}/bin/golangci-lint cache clean
	@GO111MODULE=on ${GOPATH}/bin/golangci-lint run --timeout=5m --config ./.golangci.yml

lint-fix: getdeps ## runs golangci-lint suite of linters with automatic fixes
	@echo "Running $@ check"
	@GO111MODULE=on ${GOPATH}/bin/golangci-lint run --timeout=5m --config ./.golangci.yml --fix

install: console
	@echo "Installing console binary to '$(GOPATH)/bin/console'"
	@mkdir -p $(GOPATH)/bin && cp -f $(PWD)/console $(GOPATH)/bin/console
	@echo "Installation successful. To learn more, try \"console --help\"."

swagger-gen: clean-swagger swagger-console apply-gofmt
	@echo "Done Generating swagger server code from yaml"

apply-gofmt:
	@echo "Applying gofmt to all generated an existing files"
	@GO111MODULE=on gofmt -w .

clean-swagger:
	@echo "cleaning"
	@rm -rf models
	@rm -rf api/operations

swagger-console:
	@echo "Generating swagger server code from yaml"
	@go tool swagger version
	@go tool swagger generate server -A console --main-package=management --server-package=api --exclude-main -P models.Principal -f ./swagger.yml -r hack/swagger-header.txt
	@echo "Ensure basic install"
	@(cd web-app && yarn)
	@echo "Generating typescript api"
	@make swagger-typescript-api path="../swagger.yml" output="./src/api" name="consoleApi.ts"
	@# Preserve the customized server and the reviewed config-import binding contract.
	@git restore api/server.go api/operations/configuration/post_configs_import_parameters.go
	@python3 hack/preserve-swagger-compat.py

swagger-typescript-api:
	@(cd web-app && yarn swagger-typescript-api generate -p $(path) -o $(output) -n $(name) --custom-config ../generator.config.js)

assets:
	@(if [ -f "${NVM_DIR}/nvm.sh" ]; then \. "${NVM_DIR}/nvm.sh" && nvm install && nvm use ; fi &&\
	  cd web-app && corepack enable && yarn install --immutable && make build-static && yarn prettier --write . --log-level warn)

test-integration:
	@(docker stop pgsqlcontainer || true)
	@(docker stop minio || true)
	@(docker stop console || true)
	@(docker stop minio2 || true)
	@(docker stop console2 || true)
	@(docker network rm mynet123 || true)
	@echo "create docker network to communicate containers MinIO & PostgreSQL"
	@(docker network create --subnet=173.18.0.0/29 mynet123)
	@echo "docker run with MinIO Version below:"
	@echo $(MINIO_VERSION)
	@echo "MinIO 1"
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 --net=mynet123 --ip=173.18.0.2 -d --name minio --rm -p 9000:9000 -e MINIO_KMS_SECRET_KEY=my-minio-key:OSMM+vkKUTCvQs9YL/CVMIMt43HFhkUpqJxTmGl6rYw= -e MINIO_UPDATE=off -e MINIO_BROWSER=off $(MINIO_VERSION) server /data{1...4} --console-address ':9091' && sleep 5)
	@(docker run -p 9091:9091 --net=mynet123 --ip=173.18.0.5 -e CONSOLE_MINIO_SERVER=http://173.18.0.2:9000 -e CONSOLE_PORT=9091 --rm -d --name console $(TAG) && sleep 5)
	@echo "MinIO 2"
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 --net=mynet123 --ip=173.18.0.3 -d --name minio2 --rm -p 9001:9001 -e MINIO_KMS_SECRET_KEY=my-minio-key:OSMM+vkKUTCvQs9YL/CVMIMt43HFhkUpqJxTmGl6rYw= -e MINIO_UPDATE=off -e MINIO_BROWSER=off $(MINIO_VERSION) server /data{1...4} --address ':9001' --console-address ':9092' && sleep 5)
	@(docker run -p 9092:9092 --net=mynet123 --ip=173.18.0.6 -e CONSOLE_MINIO_SERVER=http://173.18.0.3:9001 -e CONSOLE_PORT=9092 --rm -d --name console2 $(TAG) && sleep 5)
	@echo "Postgres"
	@(docker run --net=mynet123 --ip=173.18.0.4 --name pgsqlcontainer --rm -e POSTGRES_PASSWORD=password -d postgres && sleep 5)
	@echo "execute test and get coverage for test-integration:"
	@(cd integration && go test -coverpkg=../api -c -tags testrunmain . && mkdir -p coverage &&  ./integration.test -test.v -test.run "^Test*" -test.coverprofile=coverage/system.out)
	@(docker stop pgsqlcontainer)
	@(docker stop minio)
	@(docker stop console)
	@(docker stop minio2)
	@(docker stop console2)
	@(docker network rm mynet123)

test-replication:
	@(docker stop minio || true)
	@(docker stop minio1 || true)
	@(docker stop minio2 || true)
	@(docker network rm mynet123 || true)
	@(docker network create mynet123)
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 \
	  --net=mynet123 -d \
	  --name minio \
	  --rm \
	  -p 9000:9000 \
	  -p 6000:6000 \
	  -e MINIO_KMS_SECRET_KEY=my-minio-key:OSMM+vkKUTCvQs9YL/CVMIMt43HFhkUpqJxTmGl6rYw= \
	  -e MINIO_ROOT_USER="minioadmin" \
	  -e MINIO_ROOT_PASSWORD="minioadmin" \
	  -e MINIO_UPDATE=off \
	  $(MINIO_VERSION) server /data{1...4} \
	  --address :9000 \
	  --console-address :6000)
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 \
	  --net=mynet123 -d \
	  --name minio1 \
	  --rm \
	  -p 9001:9001 \
	  -p 6001:6001 \
	  -e MINIO_KMS_SECRET_KEY=my-minio-key:OSMM+vkKUTCvQs9YL/CVMIMt43HFhkUpqJxTmGl6rYw= \
	  -e MINIO_ROOT_USER="minioadmin" \
	  -e MINIO_ROOT_PASSWORD="minioadmin" \
	  -e MINIO_UPDATE=off \
	  $(MINIO_VERSION) server /data{1...4} \
	  --address :9001 \
	  --console-address :6001)
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 \
	  --net=mynet123 -d \
	  --name minio2 \
	  --rm \
	  -p 9002:9002 \
	  -p 6002:6002 \
	  -e MINIO_KMS_SECRET_KEY=my-minio-key:OSMM+vkKUTCvQs9YL/CVMIMt43HFhkUpqJxTmGl6rYw= \
	  -e MINIO_ROOT_USER="minioadmin" \
	  -e MINIO_ROOT_PASSWORD="minioadmin" \
	  -e MINIO_UPDATE=off \
	  $(MINIO_VERSION) server /data{1...4} \
	  --address :9002 \
	  --console-address :6002)
	@(cd replication && go test -coverpkg=../api -c -tags testrunmain . && mkdir -p coverage && ./replication.test -test.v -test.run "^Test*" -test.coverprofile=coverage/replication.out)
	@(docker stop minio || true)
	@(docker stop minio1 || true)
	@(docker stop minio2 || true)
	@(docker network rm mynet123 || true)

# The console under test and Dex must agree on one redirect URI, so the port is
# picked here rather than hardcoded to 9090; only this target needs it, so the
# probe stays inside the recipe instead of running on every make invocation.
test-sso-integration:
	@set -eu; \
	port="$${SSO_TEST_CONSOLE_PORT:-}"; \
	if [ -z "$$port" ]; then \
		port="$$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1]); s.close()' || true)"; \
	fi; \
	if [ -z "$$port" ]; then \
		echo "test-sso-integration: unable to pick a free console port; set SSO_TEST_CONSOLE_PORT" >&2; \
		exit 1; \
	fi; \
	$(MAKE) --no-print-directory cleanup-sso-integration; \
	trap '$(MAKE) --no-print-directory cleanup-sso-integration' EXIT; \
	$(MAKE) --no-print-directory test-sso-integration-run \
		MINIO_VERSION=$(MINIO_VERSION) \
		SSO_TEST_CONSOLE_PORT="$$port"

# Internal: driven by test-sso-integration, which allocates the shared port.
test-sso-integration-run:
	@test -n "$(SSO_TEST_CONSOLE_PORT)" || { echo "test-sso-integration-run needs SSO_TEST_CONSOLE_PORT; run 'make test-sso-integration' instead" >&2; exit 1; }
	@echo "create the network in bridge mode to communicate all containers"
	@(docker network create my-net)
	@echo "run openldap container using MinIO Image: quay.io/minio/openldap:latest"
	@(docker run \
		-e LDAP_ORGANIZATION="MinIO Inc" \
		-e LDAP_DOMAIN="min.io" \
		-e LDAP_ADMIN_PASSWORD="admin" \
		--network my-net \
		-p 389:389 \
		-p 636:636 \
		--name openldap \
		--detach quay.io/minio/openldap:latest)
	@echo "Run Dex container using MinIO Image: quay.io/minio/dex:latest"
	@(docker run \
		-e DEX_ISSUER=http://dex:5556/dex \
		-e DEX_CLIENT_REDIRECT_URI=http://127.0.0.1:$(SSO_TEST_CONSOLE_PORT)/oauth_callback \
		-e DEX_LDAP_SERVER=openldap:389 \
		--network my-net \
		-p 5556:5556 \
		--name dex \
		--detach quay.io/minio/dex:latest)
	@echo "running minio server"
	@(docker run \
	-v /data1 -v /data2 -v /data3 -v /data4 \
	--network my-net \
	-d \
	--name minio \
	--rm \
	-p 9000:9000 \
	-p 9001:9001 \
	-e MINIO_IDENTITY_OPENID_CLIENT_ID="minio-client-app" \
	-e MINIO_IDENTITY_OPENID_CLIENT_SECRET="minio-client-app-secret" \
	-e MINIO_IDENTITY_OPENID_CLAIM_NAME=name \
	-e MINIO_IDENTITY_OPENID_CONFIG_URL=http://dex:5556/dex/.well-known/openid-configuration \
	-e MINIO_IDENTITY_OPENID_REDIRECT_URI=http://127.0.0.1:$(SSO_TEST_CONSOLE_PORT)/oauth_callback \
	-e MINIO_ROOT_USER=minio \
	-e MINIO_UPDATE=off \
	-e MINIO_ROOT_PASSWORD=minio123 $(MINIO_VERSION) server /data{1...4} --address :9000 --console-address :9001)
	@echo "run mc commands to set the policy"
	@(docker run -e MC_UPDATE=off --name minio-client --network my-net -dit --entrypoint=/bin/sh docker.io/pgsty/mc:RELEASE.2026-09-16T00-00-00Z)
	@(ready=0; \
	  for attempt in $$(seq 1 30); do \
	    if docker exec minio-client mc alias set myminio/ http://minio:9000 minio minio123; then ready=1; break; fi; \
	    sleep 1; \
	  done; \
	  if [ "$$ready" -ne 1 ]; then docker logs minio; exit 1; fi)
	@echo "adding policy to Dillon Harper to be able to login:"
	@(cd sso-integration && docker cp allaccess.json minio-client:/ && docker exec minio-client mc admin policy create myminio "Dillon Harper" allaccess.json)
	@echo "Executing the test:"
	@(cd sso-integration && go test -coverpkg=../api -c -tags testrunmain . && mkdir -p coverage && SSO_TEST_CONSOLE_PORT=$(SSO_TEST_CONSOLE_PORT) ./sso-integration.test -test.v -test.run "^Test*" -test.coverprofile=coverage/sso-system.out)

cleanup-sso-integration:
	@docker rm -f openldap dex minio minio-client >/dev/null 2>&1 || true
	@docker network rm my-net >/dev/null 2>&1 || true

test-permissions-1:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-1/")
	@(docker stop minio)

test-permissions-2:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-2/")
	@(docker stop minio)

test-permissions-3:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-3/")
	@(docker stop minio)

test-permissions-4:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-4/")
	@(docker stop minio)

test-permissions-5:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-5/")
	@(docker stop minio)

test-permissions-6:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-6/")
	@(docker stop minio)

test-permissions-7:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-7/")
	@(docker stop minio)

test-permissions-8:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-8/")
	@(docker stop minio)

test-permissions-A:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-A/")
	@(docker stop minio)

test-permissions-B:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})
	@(env bash $(PWD)/web-app/tests/scripts/permissions.sh "web-app/tests/permissions-B/")
	@(docker stop minio)

test-apply-permissions:
	@(env bash $(PWD)/web-app/tests/scripts/initialize-env.sh)

test-start-docker-minio:
	@(docker run -v /data1 -v /data2 -v /data3 -v /data4 -e MINIO_UPDATE=off -d --name minio --rm -p 9000:9000 $(MINIO_VERSION) server /data{1...4})

initialize-permissions: test-start-docker-minio test-apply-permissions
	@echo "Done initializing permissions test"

cleanup-permissions:
	@(env bash $(PWD)/web-app/tests/scripts/cleanup-env.sh)
	@(docker stop minio)

initialize-docker-network:
	@(docker network create test-network)

test-start-docker-minio-w-redirect-url: initialize-docker-network
	@(docker run \
    -e MINIO_BROWSER_REDIRECT_URL='http://localhost:8000/console/subpath/' \
    -e MINIO_SERVER_URL='http://localhost:9000' \
	-e MINIO_UPDATE=off \
    -v /data1 -v /data2 -v /data3 -v /data4 \
    -d --network test-network -p 9000:9000 --name minio --rm\
	    $(MINIO_VERSION) server /data{1...4})

test-start-docker-nginx-w-subpath: initialize-docker-network
	@(docker run \
	--network test-network -p 8000:8000 \
	-d --rm \
	--add-host=host.docker.internal:host-gateway \
	-v ./web-app/tests/subpath-nginx/nginx.conf:/etc/nginx/nginx.conf \
	-e MINIO_UPDATE=off \
	--name test-nginx nginx)

test-initialize-minio-nginx: test-start-docker-minio-w-redirect-url test-start-docker-nginx-w-subpath

cleanup-minio-nginx:
	@(docker stop minio test-nginx || true)
	@(docker network rm test-network || true)

# https://stackoverflow.com/questions/19200235/golang-tests-in-sub-directory
# Note: go test ./... will run tests on the current folder and all subfolders.
# This is needed because tests can be in the folder or sub-folder(s), let's include them all please!.
test:
	@echo "execute test and get coverage"
	@(cd api && mkdir -p coverage && GO111MODULE=on go test ./... -test.v -coverprofile=coverage/coverage.out)


# https://stackoverflow.com/questions/19200235/golang-tests-in-sub-directory
# Note: go test ./... will run tests on the current folder and all subfolders.
# This is since tests in pkg folder are in subfolders and were not executed.
test-pkg:
	@echo "execute test and get coverage"
	@(cd pkg && mkdir -p coverage && GO111MODULE=on go test ./... -test.v -coverprofile=coverage/coverage-pkg.out)

coverage:
	@(GO111MODULE=on go test -v -coverprofile=coverage.out github.com/minio/console/api/... && go tool cover -html=coverage.out && open coverage.html)

clean:
	@echo "Cleaning up all the generated files"
	@find . -name '*.test' | xargs rm -fv
	@find . -name '*~' | xargs rm -fv
	@rm -vf console

docker:
	@docker buildx build --output=type=docker --platform linux/amd64 -t $(TAG) --build-arg build_version=$(BUILD_VERSION) --build-arg build_time='$(BUILD_TIME)' --build-arg build_commit='$(BUILD_COMMIT)' --build-arg build_short_commit='$(shell git show --format=%h HEAD --quiet)' --build-arg SOURCE_DATE_EPOCH='$(BUILD_EPOCH)' .

release: swagger-gen
	@echo "Generating Release: $(RELEASE)"
	@make assets
	@git add -u .
	@git add web-app/build/
