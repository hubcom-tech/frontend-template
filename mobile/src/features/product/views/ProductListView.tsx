import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ROUTER_NAME } from '@/lib/router-name';
import { productHooks } from '@/features/product/product.hooks';

export function ProductListView() {
  const router = useRouter();
  const { data: products, isLoading } = productHooks.useGetProductsInfinite({});
  if (isLoading) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Text className="text-muted-foreground">Loading products...</Text>
      </View>
    );
  }

  const flattedProducts = products?.pages.flatMap((page) => page.data);
  console.log('🚀 ~ ProductListScreen ~ flattedProducts:', flattedProducts);

  if (flattedProducts?.length === 0) {
    return (
      <View className="flex-1 bg-background justify-center items-center">
        <Text className="text-muted-foreground">No products found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={flattedProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 16, gap: 16 }}
        columnWrapperStyle={{ gap: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 bg-card rounded-xl overflow-hidden border border-border"
            onPress={() =>
              router.push({
                pathname: ROUTER_NAME.PUBLIC.PRODUCT_DETAIL,
                params: { id: item.id.toString() },
              })
            }
          >
            <Image source={{ uri: item.image }} className="w-full h-40 bg-muted" resizeMode="cover" />
            <View className="p-3">
              <Text numberOfLines={1} className="font-semibold text-foreground text-base">
                {item.name}
              </Text>
              <Text numberOfLines={1} className="text-muted-foreground text-xs mt-1">
                {item.category}
              </Text>
              <Text className="text-primary font-bold mt-2 text-lg">${item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
