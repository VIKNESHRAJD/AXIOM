#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<int> a{8,3,7,2,6,4,9,1};
    queue<int> q;
    for(int x:a) q.push(x);
    while(!q.empty()){
        cout << q.front() << ' ';
        q.pop();
    }
}
