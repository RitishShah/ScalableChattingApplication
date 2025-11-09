"use client"
import getSocket from '@/lib/socket.config';
import React, { useMemo, useEffect, useState } from 'react'
import {v4 as uuidV4} from "uuid";
import { Button } from '../ui/button';
import ChatSidebar from './ChatSidebar';
import ChatNav from './ChatNav';
import ChatUserDialog from './ChatUserDialog';
import { CustomSession } from '@/app/api/auth/[...nextauth]/options';
import Chats from './Chats';
import { fetchChatGroupUsers } from '@/fetch/groupFetch';

export const ChatBase = ({ chatGroup, users, token, chats }:{ chatGroup: GroupChatType, users: Array<GroupChatUserType> | [], token: string, chats: Array<MessageType>}) => {
  const [open, setOpen] = useState(true);
  const [chatUser, setChatUser] = useState<GroupChatUserType>();

  useEffect(() => {
    const data = localStorage.getItem(chatGroup.id);
    if(data) {
      const personData = JSON.parse(data);
      setChatUser(personData.data);
    }
  }, [chatGroup.id]);

  return (
    <div className='flex'>
      <ChatSidebar users={users}/>
      <div className='w-full md:w-4/5 bg-gradient-to-b from-gray-50 to-white'>
        {open ? (<ChatUserDialog open={open} setOpen={setOpen} chatGroup={chatGroup} token={token} />) : (<ChatNav chatGroup={chatGroup} users={users} />) }
        <Chats chatGroup={chatGroup} oldMessages={chats} chatUser={chatUser} />
      </div>
    </div>
  )
}