
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate value already exists"
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID or data format"
    });
  }

  res.status(500).json({
    message: "Internal server error"
  });
};

module.exports = errorHandler;
