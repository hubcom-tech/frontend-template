import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { productHooks } from '@/features/product/product.hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ShoppingBag } from '@/lib/icons';
import { TouchableOpacity } from 'react-native';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: response, isLoading } = productHooks.useGetProduct(id);
  const product = response?.data;

  if (isLoading) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <ActivityIndicator size="large" className="text-primary" />
      </View>
    );
  }

  if (!product) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Text className="text-muted-foreground">Product not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="relative">
          <Image 
            source={{ uri: product.image }} 
            className="w-full h-80 bg-muted"
            resizeMode="cover"
          />
          <TouchableOpacity 
            onPress={() => router.back()}
            className="absolute top-12 left-4 w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md"
          >
            <ChevronLeft size={24} className="text-white" />
          </TouchableOpacity>
        </View>

        <View className="p-6 -mt-6 bg-background rounded-t-3xl">
          <View className="w-12 h-1 bg-border self-center rounded-full mb-6" />
          
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 mr-4">
              <Text className="text-sm text-primary font-bold mb-1 uppercase tracking-wider">{product.category}</Text>
              <Text className="text-2xl font-bold text-foreground">{product.name}</Text>
            </View>
            <Text className="text-2xl font-bold text-primary">${product.price}</Text>
          </View>

          <Text className="text-muted-foreground leading-6 text-base mb-8">
            {product.description}
          </Text>

          <View className="space-y-4">
            <Text className="text-lg font-semibold text-foreground">Details</Text>
            <View className="flex-row justify-between py-3 border-b border-border">
              <Text className="text-muted-foreground">Category</Text>
              <Text className="text-foreground font-medium">{product.category}</Text>
            </View>
             <View className="flex-row justify-between py-3 border-b border-border">
              <Text className="text-muted-foreground">ID</Text>
              <Text className="text-foreground font-medium text-xs">{product.id}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
        <TouchableOpacity className="w-full bg-primary h-14 rounded-2xl flex-row items-center justify-center shadow-lg shadow-primary/20">
          <ShoppingBag size={20} className="text-primary-foreground mr-2" />
          <Text className="text-primary-foreground font-bold text-lg">Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}