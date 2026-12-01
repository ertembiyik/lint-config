import UIKit

func layout(view: UIView, label: UILabel, other: UIView) {
    view.pin
        .top()
        // A comment inside the chain keeps it a chain.
        .left(16) // ✗
        .marginRight(8) // ✗
    view.pin.top().right(16) // ✗
    view.pin.after(of: other, aligned: .left) // ✗
    view.pin.top(to: other.edge.left) // ✗
    view.pin.topRight(to: other.anchor.topEnd) // ✗
    view.pin.top(to: other.anchor.bottomLeft) // ✗
    label.textAlignment = .right // ✗
    view.pin.after(of: other, aligned:
        .left) // ✗
}
