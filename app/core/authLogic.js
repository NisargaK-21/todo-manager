import { authFeature } from "./firebaseApp";
import {signInWithEmailAndPassword} from 'firebase/auth';

export async function loginWithEmail(email,password){
    try {
   const result = await loginWithEmail(email,password);

if(result.ok){
   router.push('/dashboard');
} else {
   alert("Invalid login");
}

    } catch(exception){
            console.log(JSON.stringify(exception))

    }
}
