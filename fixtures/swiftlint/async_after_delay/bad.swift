import Foundation

func reload() {
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) { // ✗
        reloadData()
    }
}

func reloadLater() {
    DispatchQueue.main.asyncAfter /* settle */ (deadline: .now() + 0.3) { // ✗
        reloadData()
    }
}

func reloadData() {}
