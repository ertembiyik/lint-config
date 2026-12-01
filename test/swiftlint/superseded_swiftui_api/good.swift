import SwiftUI

@Observable final class Model {}

struct Screen: View {
    var body: some View {
        NavigationStack {
            Text("Hi")
                .foregroundStyle(.red)
                .clipShape(.rect(cornerRadius: 8))
        }
    }
}
