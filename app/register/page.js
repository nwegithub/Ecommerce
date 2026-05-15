"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session } = useSession();


  if (session) {
    console.log("session",session)
    return (
      <>
        <p>Welcome {session.user.name}</p>
        <img src={session.user.image} width={200} height={200}/>
        <button onClick={() => signOut()}>
          Logout
        </button>
      </>
    );
  }

  return (
    <button onClick={() => signIn("google")}>
      Sign in with Google
    </button>
  );
}