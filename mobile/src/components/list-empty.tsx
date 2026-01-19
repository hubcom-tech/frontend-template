import { useHeaderBarHeight } from '@/hooks/use-header-bar-height';
import { Text, View } from 'react-native';
import { useI18n } from '@/providers/i18nProvider';
export const ListEmptyComponent = () => {
  const headerHeight = useHeaderBarHeight();
  const { t } = useI18n();
  return (
    <View
      className="absolute z-10 left-0 right-0 top-0 flex-1 h-full gap-2 justify-center items-center bg-ds-bgMain"
      style={{ paddingTop: headerHeight }}
    >
      <Text className="text-ds-textSecondary">{t('create.No data found')}</Text>
    </View>
  );
};
