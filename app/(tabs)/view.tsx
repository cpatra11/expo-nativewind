import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function View() {
    return (
        <SafeAreaView className="flex-1 justify-center items-center bg-background">
            <Text className="text-2xl font-bold text-foreground">View</Text>
        </SafeAreaView>
    );
}