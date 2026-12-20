import { keccak256, toUtf8Bytes } from "ethers";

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

// creating Transaction list for Block1
const block1TxList =
[
    {from: "alice", to: "bob", value: 1, nonce: 0},
    {from: "carol", to: "dave",value: 0.5, nonce: 0}
];

// block1 header to referenced field hash in body later
const block1Header =
    {
        number: genesisBlock.header.number + 1,
        timestamp: genesisBlock.header.timestamp + 12,
        parentHash: genesisBlock.hash,
        transactionsRoot: hashData(block1TxList)
    }
// checking the result
console.log(`block one is header: ${block1Header.parentHash}`);

const block1 =
    {
        header: block1Header,
        body: {transactions: block1TxList},
        hash: hashData(block1Header)
    }

function createBlock(prevBlock, txList) {
    const header = {
        number: prevBlock.header.number + 1,
        timestamp: prevBlock.header.timestamp + 12,
        parentHash: prevBlock.hash,
        transactionsRoot: hashData(txList)
    };

    const fullBlock = {
        header: header,
        body: {transactions: txList},
        hash: hashData(header)
    };
    return fullBlock;
};

// making transactions list for block2
let block2TxList = [
    {from: "bob", to: "lana", value: 1, nonce: 0},
    {from: "engkoh", to: "dave", value: 0.5, nonce: 0}
];

let block2 = createBlock(block1, block2TxList);
console.log(block2);

console.log("\n+---- CREATING THE LIST OF BLOCK ----+");
const chain = [genesisBlock];
chain.push(block1);
chain.push(block2);

function addBlock(txList) {
    // taking latest block in network with predefined function;
    const prevBlock = chain.at(-1);
    //    console.log("i am the block 2: ", prevBlock);
    const newBlock = createBlock(prevBlock, txList);

    // i think it must he a checker here
    //
    chain.push(newBlock);
    return chain;
}

// 1. explanation bellow
const txListBlock3 = [
    {from: "amit", to: "lana", value: 1, nonce: 0}
]
// 2. explanation bellow
addBlock(txListBlock3);

// explanation bellow in README.org
console.log(chain);
