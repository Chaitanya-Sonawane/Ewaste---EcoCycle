const { ethers } = require("hardhat");

async function main() {
  const EwasteTracking = await ethers.getContractFactory("EwasteTracking");
  const contract = await EwasteTracking.deploy();

  await contract.deployed();
  console.log("Contract deployed to:", contract.address);
}


main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});