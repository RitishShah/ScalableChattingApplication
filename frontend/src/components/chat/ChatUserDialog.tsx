"use client";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useParams } from "next/navigation";
import axios from "axios";
import { CHAT_GROUP_USERS } from "@/lib/apiEndPoints";
import { toast } from "sonner";

export default function ChatUserDialog({ open, setOpen, chatGroup, token }: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>>, chatGroup: GroupChatType, token: string }) {
  const params = useParams();
  const [state, setState] = useState({ name: "", passcode: "" });

  useEffect(() => {
    const data = localStorage.getItem(params["id"] as string);
    console.log("useeffect", data);
    if (data) {
      const jsonData = JSON.parse(data);
      if (jsonData?.data?.name && jsonData?.data?.group_id) {
        setOpen(false);
      }
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const localData = localStorage.getItem(params["id"] as string);

    console.log("Local Storage", localData);

    if (!localData) {
      try {
        console.log("Hi - I am", params["id"] as string);
        const res = await axios.post(CHAT_GROUP_USERS, { name: state.name, group_id: params["id"] as string }, { headers: { Authorization: token } });
        console.log("Data", res);
        localStorage.setItem(params["id"] as string, JSON.stringify(res?.data));
      } catch (error) {
        toast.error("Something went wrong. Please try again later.");
      }
    }
    if (chatGroup.passcode != state.passcode) {
      toast.error("Please enter correct passcode!");
    } else {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Name and Passcode</DialogTitle>
          <DialogDescription>Add your name and passcode to join in room</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="mt-2"><Input placeholder="Enter your name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} /></div>
          <div className="mt-2"><Input placeholder="Enter your passcode" value={state.passcode} onChange={(e) => setState({ ...state, passcode: e.target.value })} /></div>
          <div className="mt-2"><Button className="w-full">Submit</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  );
}