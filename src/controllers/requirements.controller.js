

export async function createRequirements(req, res) {
    const { id } = req.params;

    return res.json({
        success: true,
        message: "Requirements created successfully"
    })

    
}