"use client"
import React from 'react'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import Image from 'next/image';
import { signIn } from 'next-auth/react';

const LoginModal = function() {
    const handleLogin = () => {
        signIn("google", {
            callbackUrl:"/dashboard",
            redirect:true
        });
    }
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Getting Start</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Welcome to Chat Application</DialogTitle>
                    <DialogDescription> 
                        Chat Application which is user-friendly and secure for everyone.
                    </DialogDescription>
                </DialogHeader>
                <Button variant="outline" onClick={handleLogin}>
                    <Image src="/images/google.png" alt='google_logo' className='mr-4' width={25} height={25}/>
                    Continue with Google
                </Button>
            </DialogContent>
        </Dialog>
    );
};

export default LoginModal;