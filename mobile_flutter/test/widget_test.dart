import 'package:flutter_test/flutter_test.dart';
import 'package:kodatlas_mobile/main.dart';

void main() {
  testWidgets('KodAtlasApp renders cleanly', (WidgetTester tester) async {
    await tester.pumpWidget(const KodAtlasApp());
    expect(find.text('KodAtlas Mobil'), findsOneWidget);
  });
}
