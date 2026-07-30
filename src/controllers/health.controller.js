

export async function getHealth(req, res, next){
    try{
        console.log('Chequeo de Salud OK');
    } catch (error) {
        console.error('Chequeo de Salud con problemas', error)
    }
    
}