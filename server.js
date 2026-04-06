const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

const API_KEY = "f91199db30eba248f1b55924e0d7506f";

app.get("/weather", async (req, res) => {

    const city = req.query.city;

    try {

        const response = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    q: city,
                    appid: API_KEY,
                    units: "metric"
                }
            }
        );

        res.json(response.data);

    } catch (error) {

        console.log(error.response?.data);

        res.json({ error: "City not found" });

    }

});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});