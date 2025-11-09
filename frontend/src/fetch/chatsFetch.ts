import { CHATS } from "@/lib/apiEndPoints";

const fetchChats = async(id: string, token: string) => {
    const res = await fetch(`${CHATS}/${id}`, { headers: {Authorization: token}});
    if(!res.ok) {
        return [];
    }

    const response = await res.json();
    if(response?.data) {
        return response.data;
    }
    return [];
};

export default fetchChats;