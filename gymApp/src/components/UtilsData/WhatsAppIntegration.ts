// gymApp/src/components/UtilsData/WhatsAppIntegration.ts

export type Members = {
  id: string;
  Member: string;
  contact: number;
  payment: number;
  actions: "Activate" | "Due" | "Paid";
  joinDate: number;
  endDate?: number;
};

// WhatsApp send function
  export const sendWhatsAppMessage = (member: Members) => {
    const phone = `91${member.contact}`; // Country code + number
    const message = `Hi ${member.Member}, your gym plan has expired. Please renew your membership to continue your fitness journey 💪.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };