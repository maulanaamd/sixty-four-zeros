// importing keccak 256 and textToByte module
import {keccak256, toUtf8Bytes} from "ethers";

// tx var, dummy variable in order to hashed by txRoot.
const txList = [];

// function to hashing the data using keccak256 Algorithm
function hashData(data) {
    let convertToJson = JSON.stringify(data);
    let byteCode = toUtf8Bytes(convertToJson);
    let hash = keccak256(byteCode);

    return hash;
}

// genesis header
const genesisHeader =
    {
        number:0, // this is block number
        timestamp: Math.floor(Date.now() / 1000),  // this is usign second not milisecond, why? cus ethereum does that
        // genesisBlock doesnt had parentHash or Previous Block, cause it genesis though :)
        parentHash: "0x" + "0".repeat(64), // we creating an dummy parentHash
        transactionsRoot: hashData(txList), // this field is filled with a hashed transaction data. Using function we created hashData(txList)
    };

// genesis block
const genesisBlock =
    {
        header: genesisHeader, // get the object from genesisHeader Variable.
        body: {transactions: txList}, // containing an raw transaction
        hash: hashData(genesisHeader)
    };

console.log("this is was the header: ", genesisBlock.header)
console.log("this is the body: ", genesisBlock.body);
console.log("\n\n full of genesis block view: ", genesisBlock);

//console.log("this shit is called genesis Block: ", genesisBlock);

//console.log(`this is the hashed transactions data: ${pler}`);
