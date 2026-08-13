from app import qux_add, add

def test_qux_add():
    # positive inputs
    assert qux_add(2, 3) == 5
    assert qux_add(10, 20) == 30

    # negative inputs
    assert qux_add(-2, -3) == -5
    assert qux_add(-1, -10) == -11

    # zero inputs
    assert qux_add(0, 0) == 0
    assert qux_add(5, 0) == 5
    assert qux_add(0, -5) == -5

    # mixed inputs
    assert qux_add(5, -3) == 2
    assert qux_add(-5, 3) == -2

def test_legacy_add():
    assert add(2, 3) == 5
    assert add(-2, -3) == -5

if __name__ == "__main__":
    test_qux_add()
    test_legacy_add()
    print("All tests passed successfully!")
