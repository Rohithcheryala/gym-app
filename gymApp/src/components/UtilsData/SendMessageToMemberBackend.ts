// gymApp/src/components/UtilsData/SendMessageToMemberBackend.ts

import axios from "axios";

// what's app send message
export const sendMessageToMember = async (id: string) => {
  try {
    const res = await axios.post(
      `http://localhost:5000/api/members/send-message/${id}`
    );
    console.log("Message sent:", res.data);
  } catch (err) {
    console.error("Error sending message", err);
  }
};