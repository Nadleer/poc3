from app import add

def test_add():
    # positive inputs
    assert add(2, 3) == 5
    assert add(10, 20) == 30

    # negative inputs
    assert add(-1, -1) == -2
    assert add(-5, -10) == -15

    # zero inputs
    assert add(0, 0) == 0
    assert add(0, 5) == 5
    assert add(-5, 0) == -5

    print("All tests passed!")

if __name__ == "__main__":
    test_add()
