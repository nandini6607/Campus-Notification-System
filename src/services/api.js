import axios from "axios";


export const getNotifications = async()=>{

const response =
await axios.get("PASTE_API_URL_HERE");


return response.data.notifications;

}