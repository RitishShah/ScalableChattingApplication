import { CHAT_GROUP, CHAT_GROUP_USERS } from "@/lib/apiEndPoints";

const fetchChatGroups = async (token: string) => {
    const res = await fetch(CHAT_GROUP, { headers: { Authorization: token }, next: { revalidate: 60*60, tags: ["dashboard"] } });
    if(!res.ok) {
        return [];
    }
    const response = await res.json();
    if(response?.data) {
        return response?.data;
    }
    return [];
};

const fetchChatGroup = async (id: string) => {
    const res = await fetch(`${CHAT_GROUP}/${id}`, { cache:'no-cache' });
    if(!res.ok) {
        return null;
    }
    const response = await res.json();
    if(response?.data) {
        return response?.data;
    }
    return null;
};

const fetchChatGroupUsers = async (id: string) => {
    const res = await fetch(`${CHAT_GROUP_USERS}?group_id=${id}`, { cache: 'no-cache' });
    if(!res.ok) {
        return [];
    }
    const response = await res.json();
    if(response?.data) {
        return response?.data;
    }
    return [];
};

export {fetchChatGroups, fetchChatGroup, fetchChatGroupUsers};