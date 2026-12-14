FROM mcr.microsoft.com/devcontainers/base:ubuntu-24.04

WORKDIR /workspace

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

RUN mkdir -p /home/vscode/.claude && chown vscode:vscode /home/vscode/.claude
