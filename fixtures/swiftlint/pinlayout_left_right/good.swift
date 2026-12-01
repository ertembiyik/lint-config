import UIKit

func layout(view: UIView, label: UILabel, other: UIView, pages: UIView) {
    view.pin
        .top()
        .start(16)
        .marginEnd(8)
    view.pin.after(of: other, aligned: .top)
    label.textAlignment = .natural
    let insets = view.safeAreaInsets.left
    _ = insets
    // A wrapped chain that isn't PinLayout's.
    let padded = Padding()
        .left(2)
    _ = padded
    // swiftlint:disable pinlayout_left_right - pages scroll in a physical direction
    pages.pin.left(0)
    // swiftlint:enable pinlayout_left_right
}
