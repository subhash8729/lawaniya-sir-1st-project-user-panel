import {create} from "zustand"

export const useActiveWindowStore = create(set=>({
    activeWindow : "Workspace",
    setActiveWindow : (value)=>{set({activeWindow : value})}
}))
