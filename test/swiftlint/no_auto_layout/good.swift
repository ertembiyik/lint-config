import UIKit

final class Card: UIView {
    let title = UIView()

    override func layoutSubviews() {
        super.layoutSubviews()

        title.frame = bounds.insetBy(dx: 16, dy: 16)
    }
}
