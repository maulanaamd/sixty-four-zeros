// importing keccak 256 and textToByte module

import {keccak256, toUtf8Bytes} from "ethers";


const genesisBlock =
    {
        header: {
            number:0,
            timestamp: "waktu timestamp ",
            // parent hash i not include in genesisBlock
            parentHash: ,
            transactionsRoot: "ini tasarah haja co iisnya"
        },
        body: {},
        hash: "bapatir harinya"
    };


console.log(genesisBlock.body);
