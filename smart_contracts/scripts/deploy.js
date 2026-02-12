const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();

    console.log("Deploying contracts with the account:", deployer.address);

    const Identity = await hre.ethers.getContractFactory("Identity");
    const identity = await Identity.deploy();
    await identity.waitForDeployment(); // Updated for Ethers v6

    console.log("IdentityContract deployed to:", await identity.getAddress());

    const Reputation = await hre.ethers.getContractFactory("Reputation");
    const reputation = await Reputation.deploy();
    await reputation.waitForDeployment();

    console.log("ReputationContract deployed to:", await reputation.getAddress());

    // Output for Backend to consume
    const fs = require("fs");
    const config = {
        IDENTITY_ADDRESS: await identity.getAddress(),
        REPUTATION_ADDRESS: await reputation.getAddress(),
        NETWORK_URL: "http://127.0.0.1:8545"
    };

    fs.writeFileSync("../backend/app/blockchain/config.json", JSON.stringify(config, null, 2));
    console.log("Config written to backend/app/blockchain/config.json");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
