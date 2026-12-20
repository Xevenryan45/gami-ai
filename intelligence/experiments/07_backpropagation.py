print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# 1. Training data
x = 2.0
target = 10.0

# 2. Initial parameters
weight = 2.0
bias = 1.0

# 3. Forward propagation
prediction = weight * x + bias

# 4. Calculate loss
error = prediction - target
loss = error ** 2

# 5. Backpropagation: calculate gradients
weight_gradient = 2 * error * x
bias_gradient = 2 * error


# 6. Update parameters using gradient descent
learning_rate = 0.1

weight = weight - learning_rate * weight_gradient
bias = bias - learning_rate * bias_gradient

# 7. Run forward propagation again
new_prediction = weight * x + bias
new_loss = (new_prediction - target) ** 2

# 8. Display results
print("INPUT:", x)
print("TARGET:", target)

print("\nBEFORE LEARNING")
print("Original prediction: 5.0")
print("Original loss: 25.0")

print("\nBACKPROPAGATION")
print("Weight gradient:", weight_gradient)
print("Bias gradient:", bias_gradient)

print("\nAFTER LEARNING")
print("Updated weight:", weight)
print("Updated bias:", bias)
print("New prediction:", new_prediction)
print("New loss:", new_loss)

print("\nExperiment completed!")
