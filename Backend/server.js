require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { ethers } = require("ethers");

const app = express();

app.use(cors());

const PORT = 5000;

// Blockchain connection
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// API Route
app.get("/api/prices", async (req, res) => {

    try {

        // Simulated DEX prices
        const dexAPrice = Math.floor(Math.random() * 20) + 90;
        const dexBPrice = Math.floor(Math.random() * 20) + 95;

        const gasFee = 1;

        const profit = dexBPrice - dexAPrice - gasFee;

        const opportunity = profit > 0;

        const block = await provider.getBlockNumber();

        res.json({
            blockNumber: block,
            dexAPrice,
            dexBPrice,
            gasFee,
            profit,
            opportunity
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// Start Server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});