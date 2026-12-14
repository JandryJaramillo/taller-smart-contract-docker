# Implementación Inicial de Smart Contract en Contenedor Docker

Entorno reproducible con **Docker**, **Hardhat** y **Solidity** para compilar, probar y desplegar el contrato `Counter`.

## Comandos de construcción, ejecución y push

```bash
docker build -t spocks1699/smart-contract-taller:1.0.0 -t spocks1699/smart-contract-taller:latest .
docker run --rm spocks1699/smart-contract-taller:1.0.0
docker login
docker push spocks1699/smart-contract-taller:1.0.0
docker push spocks1699/smart-contract-taller:latest