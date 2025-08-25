import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
// import Icon from 'react-native-vector-icons/Ionicons'; // or use MaterialIcons, FontAwesome, etc.

const Quotes = () => {
  const [quote, setQuote] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);

  // Fetch a random quote
  const fetchQuote = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dummyjson.com/quotes/random');
      const data = await res.json();
      setQuote(data.quote);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Load the first quote on mount
  React.useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
        Quotes
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : (
        <View
          style={{
            marginBottom: 15,
            padding: 15,
            backgroundColor: '#f0f0f0',
            borderRadius: 10,
          }}
        >
          <Text style={{ fontStyle: 'italic', fontSize: 18 }}>
            `{quote}`
          </Text>
          <Text style={{ marginTop: 5, color: '#555' }}>- Author Name</Text>

          {/* Icon Button for Next Quote */}
          <TouchableOpacity
            onPress={fetchQuote}
            style={{
              marginTop: 15,
              flexDirection: 'row',
              alignItems: 'center',
              alignSelf: 'flex-end',
            }}
          >
            {/* <Icon name="arrow-forward-circle" size={30} color="#007AFF" /> */}
            <Text style={{ marginLeft: 5, fontSize: 16, color: '#007AFF' }}>
              Next
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Quotes;