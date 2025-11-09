import { authOptions, CustomSession } from '@/app/api/auth/[...nextauth]/options';
import { ChatBase } from '@/components/chat/ChatBase';
import fetchChats from '@/fetch/chatsFetch';
import { fetchChatGroup, fetchChatGroupUsers } from '@/fetch/groupFetch';
import { getServerSession } from 'next-auth';
import { notFound } from 'next/navigation';
import React from 'react'

const chat = async ({ params }:{ params: { id:string} }) => {
  const { id } = await params;
  console.log("The group id is", id);
  if(id.length !== 36) return notFound();

  const chatGroup: GroupChatType | null = await fetchChatGroup(id);
  const users: Array<GroupChatUserType> | [] = await fetchChatGroupUsers(id);
  const session: CustomSession | null = await getServerSession(authOptions);
  const chats: Array<MessageType> | [] = await fetchChats(id, session?.user?.token!);

  console.log("Chats here", chats);

  if(chatGroup === null) return notFound();
  return (
    <div>
        <ChatBase chatGroup={chatGroup} users={users} token={session?.user?.token!} chats={chats}/>
    </div>
  )
}

export default chat;