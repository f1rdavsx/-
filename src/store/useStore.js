import { create } from 'zustand';

const Store = create((set) => ({
  contacts: [],

  Contact: (contact) =>
    set((state) => ({
      contacts: [contact, ...state.contacts], 
    })),

  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((c) => c.id !== id),
    })),
}));

export default Store;
