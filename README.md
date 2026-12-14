# Implementación Inicial de Smart Contract en Contenedor Docker

Entorno reproducible con **Docker** (`node:22-alpine`), **Hardhat** y **Solidity** (`0.8.24`) para compilar, probar y desplegar el contrato inteligente `Counter`.

## Estructura del repositorio

- `contracts/Counter.sol`: Contrato inteligente contador en Solidity.
- `scripts/deploy.js`: Script de despliegue del contrato en Hardhat.
- `test/Counter.test.js`: Prueba unitaria del contrato.
- `hardhat.config.ts`: Configuración del compilador y plugins de Hardhat.
- `package.json` / `package-lock.json`: Dependencias del proyecto y fijación de versiones.
- `Dockerfile`: Definición del entorno reproducible en contenedor.
- `.dockerignore` / `.gitignore`: Exclusión de dependencias, artefactos y archivos sensibles.

## Comandos de construcción, ejecución y push

```bash
docker build -t spocks1699/smart-contract-taller:1.0.0 -t spocks1699/smart-contract-taller:latest .
docker run --rm spocks1699/smart-contract-taller:1.0.0
docker login
docker push spocks1699/smart-contract-taller:1.0.0
docker push spocks1699/smart-contract-taller:latest

## Link
https://hub.docker.com/r/spocks1699/smart-contract-taller/tags
