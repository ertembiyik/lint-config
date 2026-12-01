import SwiftUI

final class Model: ObservableObject {} // ✗

struct Screen: View {
    var body: some View {
        NavigationView { // ✗
            Text("Hi")
                .foregroundColor(.red) // ✗
                .cornerRadius(8) // ✗
        }
    }
}
