import React from "react";

const Ticket = () => {
  const styles = {
    body: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4f4f4",
      display: "flex",
      justifyContent: "center",
      padding: "20px",
    },
    ticket: {
      backgroundColor: "white",
      border: "2px solid #004aad",
      borderRadius: "10px",
      padding: "20px",
      maxWidth: "400px",
      textAlign: "center",
    },
    h1: {
      color: "#004aad",
      fontSize: "24px",
      marginBottom: "10px",
    },
    h2: {
      color: "#333",
      fontSize: "18px",
      marginBottom: "15px",
    },
    p: {
      margin: "5px 0",
      fontSize: "14px",
    },
    link: {
      display: "inline-block",
      backgroundColor: "#0070ba",
      color: "white",
      padding: "8px 16px",
      textDecoration: "none",
      borderRadius: "5px",
      margin: "10px 0",
    },
    barcode: {
      fontFamily: "'Courier New', Courier, monospace",
      fontSize: "16px",
      margin: "15px 0",
      backgroundColor: "#eee",
      padding: "8px",
      borderRadius: "5px",
    },
    footer: {
      fontSize: "12px",
      color: "#666",
      marginTop: "15px",
    },
  };

  return (
    <div style={styles.body}>
      <div style={styles.ticket}>
        <h1 style={styles.h1}>Ticketmaster</h1>
        <h2 style={styles.h2}>Oasis Reunion Tour 2025</h2>
        <p style={styles.p}>
          <strong>Artist:</strong> Oasis
        </p>
        <p style={styles.p}>
          <strong>Date:</strong> Saturday, 27th September 2025
        </p>
        <p style={styles.p}>
          <strong>Time:</strong> 5:00 PM
        </p>
        <p style={styles.p}>
          <strong>Venue:</strong> Wembley Stadium, London, UK
        </p>
        <p style={styles.p}>
          <strong>Section:</strong> Floor Standing
        </p>
        <p style={styles.p}>
          <strong>Quantity:</strong> 2 Tickets
        </p>
        <p style={styles.p}>
          <strong>Ticket Price:</strong> £275.00 per ticket
        </p>
        <p style={styles.p}>
          <strong>Total Price:</strong> £550.00
        </p>
        <p style={styles.p}>
          <strong>Order Number:</strong> TM-UK-2025-987654323
        </p>
        <p style={styles.p}>
          <strong>Ticket 1:</strong> Floor Standing, Admission 1
        </p>
        <a
          style={styles.link}
          href="https://paypal.me/johnmasire2003/275.00"
          target="_blank"
          rel="noreferrer"
        >
          Buy via PayPal
        </a>
        <p style={styles.p}>
          <strong>Ticket 2:</strong> Floor Standing, Admission 2
        </p>
        <a
          style={styles.link}
          href="https://paypal.me/johnmasire2003/275.00"
          target="_blank"
          rel="noreferrer"
        >
          Buy via PayPal
        </a>
        <p style={styles.barcode}>[████████████████████]</p>
        <p style={styles.p}>
          <strong>Important:</strong> Scan barcode for entry. Both ticket
          holders must enter together.
        </p>
        <p style={styles.footer}>Powered by Ticketmaster</p>
      </div>
    </div>
  );
};

export default Ticket;
