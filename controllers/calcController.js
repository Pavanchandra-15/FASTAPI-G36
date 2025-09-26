// controllers/calcController.js
exports.calculate = (req, res) => {
    let { op, a, b } = req.body;

    if (a === undefined || b === undefined)
        return res.status(400).json({ error: "a and b are required" });

    a = Number(a);
    b = Number(b);

    if (isNaN(a) || isNaN(b))
        return res.status(400).json({ error: "a and b must be numbers" });

    // Normalize operator symbols to text
    const opMap = {
        "+": "add", "add": "add",
        "-": "sub", "sub": "sub",
        "*": "mul", "x": "mul", "mul": "mul",
        "/": "div", "div": "div",
        "%": "mod", "mod": "mod",
        "^": "pow", "pow": "pow"
    };

    op = opMap[op.toString().toLowerCase()];
    if (!op) return res.status(400).json({ error: "Unsupported operation" });

    let result;
    try {
        switch (op) {
            case "add": result = a + b; break;
            case "sub": result = a - b; break;
            case "mul": result = a * b; break;
            case "div":
                if (b === 0) return res.status(400).json({ error: "Division by zero" });
                result = a / b; break;
            case "mod":
                if (b === 0) return res.status(400).json({ error: "Mod by zero" });
                result = a % b; break;
            case "pow": result = Math.pow(a, b); break;
        }
    } catch (err) {
        return res.status(500).json({ error: "Calculation error", details: err.message });
    }

    res.json({
        user: req.user.username,
        operation: op,
        a,
        b,
        result
    });
};
