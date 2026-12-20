# This image is used only within CI and is never pushed to a registry.
FROM docker.io/pgsty/silo:RELEASE.2026-12-07T07-00-00Z@sha256:03a0c8c46c8d171499b7a7765aaea4e868b1efa6c2706b792f863ceffcf3a293
COPY silo /silo-test
ENV MINIO_CI_CD=1
ENTRYPOINT ["/silo-test"]
