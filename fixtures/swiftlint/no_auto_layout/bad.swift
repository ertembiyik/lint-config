import UIKit

func layout(view: UIView, parent: UIView) {
    view.translatesAutoresizingMaskIntoConstraints = false // ✗
    NSLayoutConstraint.activate([ // ✗
        view.topAnchor.constraint(equalTo: parent.topAnchor), // ✗
    ])
}
