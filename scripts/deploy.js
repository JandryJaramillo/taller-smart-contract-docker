import { network } from "hardhat";

const { ethers } = await network.connect();

const Counter = await ethers.getContractFactory("Counter");
const counter = await Counter.deploy();
await counter.waitForDeployment();

console.log("Contrato Counter desplegado en:", await counter.getAddress());