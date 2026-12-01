import Foundation

func reload(completion: @escaping () -> Void) {
    DispatchQueue.main.async {
        completion()
    }
}

func showToast() {
    // swiftlint:disable:next async_after_delay - the toast stays up for two seconds by design
    DispatchQueue.main.asyncAfter(deadline: .now() + 2) {}
}
