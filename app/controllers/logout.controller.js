
const logoutController = async (req,res)=>{
    res.clearCookie('token')
    res.json({
        statusMessage:"LOGOUT",
        message:"logout successful"
    })
}


export default logoutController