function errHandler(error, req, res, next) {
    console.log(error);
    res.status(500).json({ error: "Internal error"});
}
export default errHandler;