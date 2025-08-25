import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from "react-native";
import React from "react";
import { ArrowBigLeft, ArrowBigRight, X } from "lucide-react-native";

interface ProductType {
  id: number;
  title: string;
  price: number;
  description: string;
  brand: string;
  rating: number;
  images: string[];
}

const Product = () => {
  const [products, setProducts] = React.useState<ProductType[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [modalVisible, setModalVisible] = React.useState(false);

  React.useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.error(error));
  }, []);

  if (products.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Loading Products...</Text>
      </View>
    );
  }

  const currentProduct = products[currentIndex];

  const handleNext = () => {
    if (currentIndex < products.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}> Product</Text>

      {/* Product Card */}
      <View style={styles.card}>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Image
            source={{ uri: currentProduct.images[0] }}
            style={styles.image}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.title}>{currentProduct.title}</Text>
        <Text style={styles.price}>${currentProduct.price}</Text>
        <Text style={styles.brand}>Brand: {currentProduct.brand}</Text>
        <Text style={styles.rating}>⭐ {currentProduct.rating}</Text>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={handlePrev}
          disabled={currentIndex === 0}
          style={[styles.navButton, currentIndex === 0 && styles.disabledButton]}
        >
          <ArrowBigLeft color="#464141ff" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleNext}
          disabled={currentIndex === products.length - 1}
          style={[
            styles.navButton,
            currentIndex === products.length - 1 && styles.disabledButton,
          ]}
        >
          <ArrowBigRight color="#3d3939ff" />
        </TouchableOpacity>
      </View>

      {/* Modal for Product Details */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            {/* Close Icon */}
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeIcon}
            >
              <X size={22} color="#333" />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Product Images Carousel */}
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={{ marginBottom: 15 }}
              >
                {currentProduct.images.map((img, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: img }}
                    style={styles.modalImage}
                    resizeMode="contain"
                  />
                ))}
              </ScrollView>

              <Text style={styles.modalTitle}>{currentProduct.title}</Text>
              <Text style={styles.modalPrice}>${currentProduct.price}</Text>
              <Text style={styles.modalMeta}>
                Brand: {currentProduct.brand} | ⭐ {currentProduct.rating}
              </Text>
              <Text style={styles.modalDescription}>
                {currentProduct.description}
              </Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Product;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#f5f6fa",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loading: {
    fontSize: 16,
    color: "#777",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#222",
  },

  // Card Style
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    width: "90%",
    marginBottom: 20,
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  price: {
    fontSize: 17,
    color: "#27ae60",
    fontWeight: "bold",
    marginBottom: 6,
  },
  brand: {
    fontSize: 14,
    color: "#555",
    marginBottom: 3,
  },
  rating: {
    fontSize: 14,
    color: "#f39c12",
  },

  // Navigation buttons
  buttonContainer: {
    flexDirection: "row",
    gap: 25,
  },
  navButton: {
    padding: 15,
    borderRadius: 50,
    backgroundColor: "#f2f6faff",
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: "#aaa",
  },

  // Modal
  modalBackground: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    maxHeight: "85%",
  },
  closeIcon: {
    position: "absolute",
    right: 15,
    top: 15,
    zIndex: 10,
  },
  modalImage: {
    width: 320,
    height: 280,
    borderRadius: 12,
    marginRight: 10,
    backgroundColor: "#f9f9f9",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#222",
  },
  modalPrice: {
    fontSize: 18,
    color: "#27ae60",
    fontWeight: "bold",
    marginBottom: 5,
  },
  modalMeta: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
    textAlign: "justify",
  },
});
