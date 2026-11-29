/** Same-origin Cloudflare Worker API. Do not store authentication tokens in localStorage. */
export async function api(path,{method='GET',body,signal}={}){
 const response=await fetch('/api'+path,{method,credentials:'same-origin',headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal});
 const data=await response.json().catch(()=>({error:'Unexpected response'}));
 if(!response.ok)throw new Error(data.error||'Request failed');
 return data;
}
export const register=({displayName,email,password,handle})=>api('/auth/register',{method:'POST',body:{displayName,email,password,handle}});
export const login=({email,password})=>api('/auth/login',{method:'POST',body:{email,password}});
export const logout=()=>api('/auth/logout',{method:'POST'});
export const me=()=>api('/me');
export const people=q=>api('/people?q='+encodeURIComponent(q||''));
export const posts=()=>api('/posts');
export const publish=body=>api('/posts',{method:'POST',body:{body}});
export const follow=userId=>api('/follows',{method:'POST',body:{userId}});
export const block=userId=>api('/blocks',{method:'POST',body:{userId}});

export const conversations=()=>api('/conversations');
export const messages=recipientId=>api('/messages?with='+encodeURIComponent(recipientId));
export const sendMessage=(recipientId,body)=>api('/messages',{method:'POST',body:{recipientId,body}});
export const report=(userId,reason)=>api('/reports',{method:'POST',body:{userId,reason}});

export const requestPasswordReset=email=>api('/auth/forgot-password',{method:'POST',body:{email}});
export const resetPassword=(token,password)=>api('/auth/reset-password',{method:'POST',body:{token,password}});

export const profile=()=>api('/profile');
export const following=()=>api('/follows');
export const unfollow=userId=>api('/follows',{method:'DELETE',body:{userId}});

export const likePost=postId=>api('/posts/like',{method:'POST',body:{postId}});
export const comments=postId=>api('/posts/comments?postId='+encodeURIComponent(postId));
export const addComment=(postId,body)=>api('/posts/comments',{method:'POST',body:{postId,body}});
export const notifications=()=>api('/notifications');
export const markNotificationsRead=()=>api('/notifications/read',{method:'POST'});

export async function uploadMedia(file,kind,recipientId=''){const response=await fetch('/api/media?kind='+encodeURIComponent(kind)+'&recipientId='+encodeURIComponent(recipientId),{method:'POST',credentials:'same-origin',headers:{'content-type':file.type},body:file});const data=await response.json().catch(()=>({error:'Upload failed'}));if(!response.ok)throw new Error(data.error||'Upload failed');return data}
export const updateProfile=(displayName,bio)=>api('/profile',{method:'PATCH',body:{displayName,bio}});
