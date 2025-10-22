import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 12,
    backgroundColor: "#f8f8f8",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "#1f2937",
  },
  section: {
    marginBottom: 10,
    fontSize: 12,
    color: "#374151",
  },
  header: {
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
    borderBottomStyle: "solid",
  },
  itemsHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
    borderBottomStyle: "solid",
    paddingBottom: 5,
    marginBottom: 5,
    fontWeight: "bold",
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingVertical: 2,
  },
  itemCell: {
    width: "30%",
  },
  totalContainer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: "#d1d5db",
    borderTopStyle: "solid",
    paddingTop: 10,
  },
  total: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
  },
  status: {
    fontSize: 12,
    marginTop: 5,
    textAlign: "right",
    color: "#10b981", 
  },
});

const InvoiceDocument = ({ invoice }) => {
  const data = invoice.data || {};
  const items = Array.isArray(data.item) ? data.item : [];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Invoice #{data.saleId}</Text>
          <Text style={styles.section}>
            Date: {new Date(data?.createdAt || Date.now()).toLocaleString()}
          </Text>
          <Text style={styles.section}>Seller: {data.user?.name}</Text>
          <Text style={styles.section}>Email: {data.user?.email}</Text>
        </View>

        <View>
          <View style={styles.itemsHeader}>
            <Text style={styles.itemCell}>Item</Text>
            <Text style={styles.itemCell}>Quantity</Text>
            <Text style={styles.itemCell}>Price</Text>
          </View>
          {items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <Text style={styles.itemCell}>{item.name}</Text>
              <Text style={styles.itemCell}>{item.quantity}</Text>
              <Text style={styles.itemCell}>${item.lineTotal}</Text>
            </View>
          ))}

           <View style={styles.totalContainer}>
            <Text style={styles.total}>Total: ${data.lineTotal}</Text>
            <Text style={styles.status}>Status: Paid</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default InvoiceDocument;
