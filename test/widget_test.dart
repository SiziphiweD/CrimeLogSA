import 'package:flutter_test/flutter_test.dart';
import 'package:crimelog_sa/main.dart' as app;

void main() {
  testWidgets('App launches', (WidgetTester tester) async {
    await tester.pumpWidget(const app.CrimeLogSAApp());
    expect(find.text('CrimeLog SA'), findsNothing);
  });
}
