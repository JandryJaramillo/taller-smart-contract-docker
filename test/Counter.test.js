import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Counter", function () {
  it("Debe iniciar en 0 e incrementar a 1", async function () {
    const Counter = await ethers.getContractFactory("Counter");
    const counter = await Counter.deploy();

    expect(await counter.getCount()).to.equal(0n);

    await counter.increment();
    expect(await counter.getCount()).to.equal(1n);
  });
});