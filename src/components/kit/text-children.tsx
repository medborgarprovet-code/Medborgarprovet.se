import { Children, type ReactNode } from 'react';
import { Text } from 'react-native';

/**
 * Wraps any bare string/number children in a styled <Text> so that
 * shadcn-style usage like `<Button><Icon/>Label</Button>` renders on RN.
 */
export function renderTextChildren(children: ReactNode, textClass: string) {
  return Children.map(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      return <Text className={textClass}>{child}</Text>;
    }
    return child;
  });
}
