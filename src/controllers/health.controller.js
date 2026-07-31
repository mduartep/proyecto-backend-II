

export async function getHealth(req, res){
    try{
        res.status(201).json( { status: "success", 
                                message: "Servicio respondiendo correctamente"
        });
    } catch (error) {
        res.status(400).json({ status: "error", 
                               error: "Servicio con problemas!!!" });    }
    
}