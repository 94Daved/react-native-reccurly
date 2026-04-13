import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="">
      <Text>SubscriptionDetails: {id}</Text>
      <Link href="/" className="mt-4 bg-blue-800 text-white p-4">
        Go home
      </Link>
    </View>
  );
};

export default SubscriptionDetails;
