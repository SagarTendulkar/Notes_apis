//Starting the server
const app = require("./src/app")


// starts on a port
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is breathing on port ${PORT}`)
})